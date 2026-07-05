import crypto from 'crypto';

/**
 * Parses a V8 stack trace string to find the top-most meaningful frame.
 * Extracts the base file name, the function name, and the line number.
 * 
 * @param {string} stack - Raw stack trace string
 * @returns {object} { fileName, functionName, line }
 */
export function parseStackTrace(stack) {
  if (!stack || typeof stack !== 'string') {
    return { fileName: 'unknown', functionName: 'unknown', line: 'unknown' };
  }

  const lines = stack.split('\n');

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('at ')) {
      // 1. Match: "at functionName (path/to/file.js:line:col)" or "at async functionName (path/to/file.js:line:col)"
      const funcMatch = trimmed.match(/at\s+(?:async\s+)?([^\s()]+)\s+\((.+?):(\d+):(\d+)\)/);
      if (funcMatch) {
        const functionName = funcMatch[1];
        const fullPath = funcMatch[2];
        const lineNo = funcMatch[3];
        // Extract base filename (handles both UNIX and Windows paths)
        const fileName = fullPath.split(/[/\\]/).pop();
        return { fileName, functionName, line: lineNo };
      }

      // 2. Match: "at path/to/file.js:line:col" (no function name, e.g., global scope code)
      const anonymousMatch = trimmed.match(/at\s+(.+?):(\d+):(\d+)/);
      if (anonymousMatch) {
        const fullPath = anonymousMatch[1];
        const lineNo = anonymousMatch[2];
        const fileName = fullPath.split(/[/\\]/).pop();
        return { fileName, functionName: 'anonymous', line: lineNo };
      }
    }
  }

  return { fileName: 'unknown', functionName: 'unknown', line: 'unknown' };
}

/**
 * Combines the error message template and top stack frame, hashing them to get a unique hex fingerprint.
 * 
 * @param {string} message - Error message
 * @param {string} stack - Raw stack trace
 * @returns {string} SHA-256 hexadecimal hash
 */
export function generateFingerprint(message, stack) {
  const { fileName, functionName, line } = parseStackTrace(stack);
  const cleanMessage = message ? message.trim() : 'UnknownError';
  
  // Format top-frame representation
  const topFrame = `${fileName}:${functionName}:${line}`;
  
  // Generate stable SHA-256 fingerprint
  const hashInput = `${cleanMessage}|${topFrame}`;
  return crypto.createHash('sha256').update(hashInput).digest('hex');
}

/**
 * Parses all frames from a V8 stack trace string.
 * 
 * @param {string} stack - Raw stack trace string
 * @returns {Array<object>} Array of parsed frame objects
 */
export function parseAllStackFrames(stack) {
  if (!stack || typeof stack !== 'string') {
    return [];
  }

  const lines = stack.split('\n');
  const frames = [];

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('at ')) {
      // 1. Match: "at functionName (path/to/file.js:line:col)" or "at async functionName (path/to/file.js:line:col)"
      const funcMatch = trimmed.match(/at\s+(?:async\s+)?([^\s()]+)\s+\((.+?):(\d+):(\d+)\)/);
      if (funcMatch) {
        const functionName = funcMatch[1];
        const fullPath = funcMatch[2];
        const lineNo = funcMatch[3];
        const colNo = funcMatch[4];
        const fileName = fullPath.split(/[/\\]/).pop();
        frames.push({
          functionName,
          file: fileName,
          line: parseInt(lineNo, 10),
          column: parseInt(colNo, 10)
        });
        continue;
      }

      // 2. Match: "at path/to/file.js:line:col"
      const anonymousMatch = trimmed.match(/at\s+(.+?):(\d+):(\d+)/);
      if (anonymousMatch) {
        const fullPath = anonymousMatch[1];
        const lineNo = anonymousMatch[2];
        const colNo = anonymousMatch[3];
        const fileName = fullPath.split(/[/\\]/).pop();
        frames.push({
          functionName: 'anonymous',
          file: fileName,
          line: parseInt(lineNo, 10),
          column: parseInt(colNo, 10)
        });
      }
    }
  }

  return frames;
}

