export const ErrorCode = {
    OK: {
        code: 1,
        message: 'ok',
        code_name: 'OK',
    },
    OK_UP: {
        code: 10,
        message: 'update require',
        code_name: 'OK_UP',
    },
    FAIL: {
        code: -1,
        message: 'failed',
        code_name: 'FAIL',
    },
    VERION_MISMATCH: {
        code: -5,
        message: 'Version Mismatch - update require',
        code_name: 'VERION_MISMATCH',
    },
    NOT_FOUND: {
        code: -10,
        message: 'Data Not Found',
        code_name: 'NOT_FOUND',
    },
    DATA_REQ: {
        code: -11,
        message: 'Data required',
        code_name: 'DATA_REQ',
    },
    INVALID_VALUE: {
        code: -100,
        message: 'Invalid Data value',
        code_name: 'INVALID_VALUE',
    },
    ALREADY_DATA: {
        code: -101,
        message: 'Already exist Data',
        code_name: 'ALREADY_DATA',
    },
    USE_PCINFO: {
        code: -102,
        message: 'Already use lockpcinfo',
        code_name: 'USE_PCINFO',
    },
    USE_COLLECTION: {
        code: -103,
        message: 'Already use progcollection',
        code_name: 'USE_COLLECTION',
    },
    ACCESS_DENIED: {
        code: -104,
        message: 'Operation not permitted',
        code_name: 'ACCESS_DENIED',
    },
    REQUIRED_SOURCE_DATA: {
        code: -105,
        message: 'Required source data',
        code_name: 'REQUIRED_SOURCE_DATA',
    },
    NO_PASSWORD_MATCH: {
        code: -200,
        message: 'Passwords do not match.',
        code_name: 'NO_PASSWORD_MATCH',
    },
};
