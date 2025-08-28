export declare const formatTime: (timestamp: string | number) => string;
export declare const formatFileSize: (bytes: number) => string;
export declare const debounce: <T extends (...args: any[]) => void>(func: T, wait: number) => ((...args: Parameters<T>) => void);
export declare const throttle: <T extends (...args: any[]) => void>(func: T, limit: number) => ((...args: Parameters<T>) => void);
export declare const generateId: () => string;
export declare const deepClone: <T>(obj: T) => T;
export declare const getUrlParams: (url?: string) => Record<string, string>;
export declare const storage: {
    set: (key: string, value: any) => void;
    get: <T>(key: string, defaultValue?: T) => T | null;
    remove: (key: string) => void;
    clear: () => void;
};
export declare const regex: {
    email: RegExp;
    phone: RegExp;
    url: RegExp;
    password: RegExp;
};
export declare const validators: {
    isEmail: (email: string) => boolean;
    isPhone: (phone: string) => boolean;
    isUrl: (url: string) => boolean;
    isStrongPassword: (password: string) => boolean;
};
declare const _default: {
    formatTime: (timestamp: string | number) => string;
    formatFileSize: (bytes: number) => string;
    debounce: <T extends (...args: any[]) => void>(func: T, wait: number) => ((...args: Parameters<T>) => void);
    throttle: <T extends (...args: any[]) => void>(func: T, limit: number) => ((...args: Parameters<T>) => void);
    generateId: () => string;
    deepClone: <T>(obj: T) => T;
    getUrlParams: (url?: string) => Record<string, string>;
    storage: {
        set: (key: string, value: any) => void;
        get: <T>(key: string, defaultValue?: T) => T | null;
        remove: (key: string) => void;
        clear: () => void;
    };
    regex: {
        email: RegExp;
        phone: RegExp;
        url: RegExp;
        password: RegExp;
    };
    validators: {
        isEmail: (email: string) => boolean;
        isPhone: (phone: string) => boolean;
        isUrl: (url: string) => boolean;
        isStrongPassword: (password: string) => boolean;
    };
};
export default _default;
