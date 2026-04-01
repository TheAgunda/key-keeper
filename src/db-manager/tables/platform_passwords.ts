const PlatformPasswordsTableName = `platform_passwords`;

const PlatformPasswordsTableSchema = `
CREATE TABLE IF NOT EXISTS ${PlatformPasswordsTableName} (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    notes TEXT,
    platform_name TEXT NOT NULL,
    website_url TEXT,
    username TEXT,
    encrypted_password TEXT,
    category TEXT,
    is_favorite INTEGER DEFAULT 0,
    hostname TEXT,
    port INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
`;

export { PlatformPasswordsTableName };
export default PlatformPasswordsTableSchema;