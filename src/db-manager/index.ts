
import Database from "better-sqlite3";
import path from "path";
import { app } from "electron";
import fs from "fs";
import PlatformPasswords, { PlatformPasswordsTableName } from "./tables/platform_passwords";
import { PlatformPassword } from "../types/global";
class DBManager {
    private static instance: DBManager;
    private db: Database.Database | null = null;
    private dbPath: string;

    private constructor() {
        this.dbPath =
            process.env.NODE_ENV === "development"
                ? "./src/database/app.db"
                : path.join(app.getPath("userData"), "app.db");

        this.init();
    }

    public static getInstance(): DBManager {
        if (!DBManager.instance) {
            DBManager.instance = new DBManager();
        }
        return DBManager.instance;
    }

    private init() {
        this.db = new Database(this.dbPath);
        this.db.pragma("journal_mode = WAL");
        console.log("DB initialized:", this.dbPath);
    }

    public getDB() {
        if (!this.db) {
            this.init();
        }
        return this.db!;
    }

    public close() {
        if (this.db) {
            this.db.close();
            this.db = null;
            console.log("DB connection closed");
        }
    }

    public reload() {
        console.log("Reloading DB...");
        this.close();
        this.init();
    }

    public getPath() {
        return this.dbPath;
    }


    // Create the table if it doesn't exist
    createTable() {
        if (this.db) this.db.prepare(PlatformPasswords).run();
    }

    // Create a new record @id, id, created_at,  updated_at @created_at,
    //  @updated_at
    createRecord(data: PlatformPassword) {
        const db = this.getDB();
        const insertSQL = `INSERT INTO ${PlatformPasswordsTableName} (
                                title,
                                notes,
                                platform_name,
                                website_url,
                                username,
                                encrypted_password,
                                category,
                                is_favorite,
                                hostname,
                                port
                            )
                            VALUES (
                                @title,
                                @notes,
                                @platform_name,
                                @website_url,
                                @username,
                                @encrypted_password,
                                @category,
                                @is_favorite,
                                @hostname,
                                @port
                            );`;
        const stmt = db.prepare(insertSQL);
        const insertedData = stmt.run(data);
        return this.getRecordById(insertedData.lastInsertRowid);
    }

    // Read a record by ID
    getRecordById(id: number | bigint) {
        const db = this.getDB();
        const selectSQL = `SELECT * FROM ${PlatformPasswordsTableName} WHERE id = ?`;
        const stmt = db.prepare(selectSQL);
        const record = stmt.get(id);
        return record ? record : null; // Return null if record not found
    }

    // // Update record by ID
    updateRecord(data: { id: number }) {
        const db = this.getDB();
        const updateSQL = 'UPDATE army_table SET PNO = @PNO, RANKCODE = @RANKCODE, RANK = @RANK, ARMYTYPE = @ARMYTYPE, FIRSTNAME = @FIRSTNAME, SURNAME = @SURNAME, MIDDLENAME1 = @MIDDLENAME1, HEIGHT = @HEIGHT, DATE_ENLISTED = @DATE_ENLISTED, LPDATE = @LPDATE, BIRTHDATE = @BIRTHDATE, PERMADDRES = @PERMADDRES, RESADDRESS = @RESADDRESS, PHONE_NO = @PHONE_NO, EMAIL_ADDRESS = @EMAIL_ADDRESS, NOK1 = @NOK1, NOK1A = @NOK1A, PHONE_NO1 = @PHONE_NO1, NOK1REL = @NOK1REL, NOK1RELATIONSHIP = @NOK1RELATIONSHIP, NOK1_ACCTNO = @NOK1_ACCTNO, NOK1_BNKCODE = @NOK1_BNKCODE, NOK1_BNKNAME = @NOK1_BNKNAME, NOK2 = @NOK2, NOK2A = @NOK2A, NOK2REL = @NOK2REL, NOK2RELATIONSHIP = @NOK2RELATIONSHIP, NOK2_ACCTNO = @NOK2_ACCTNO, NOK2_BNKCODE = @NOK2_BNKCODE, NOK2_BNKNAME = @NOK2_BNKNAME, PHONE_NO2 = @PHONE_NO2, SEXCODE = @SEXCODE, SEX = @SEX, STCODE = @STCODE, STATE = @STATE, UNITCODE = @UNITCODE, TOCCODE = @TOCCODE, TOC = @TOC, APTCODE = @APTCODE, APPT = @APPT, CORPCODE = @CORPCODE, CORPS = @CORPS, LGCODE = @LGCODE, LOCALGOVT = @LOCALGOVT, MARITALCODE = @MARITALCODE, MARITALSTATUS = @MARITALSTATUS, RELCODE = @RELCODE, RELIGION = @RELIGION, FMWIFE1 = @FMWIFE1, NOK_PHOTOGRAPHS = @NOK_PHOTOGRAPHS, NOK_PHOTOGRAPHS2 = @NOK_PHOTOGRAPHS2, PHOTOGRAPHS = @PHOTOGRAPHS, NOK1_PHOTO_FILENAME = @NOK1_PHOTO_FILENAME, NOK1_PHOTO_CONTENT_TYPE = @NOK1_PHOTO_CONTENT_TYPE, NOK2_PHOTO_FILENAME = @NOK2_PHOTO_FILENAME, NOK2_PHOTO_CONTENT_TYPE = @NOK2_PHOTO_CONTENT_TYPE, PHOTO_FILENAME = @PHOTO_FILENAME, PHOTO_CONTENT_TYPE = @PHOTO_CONTENT_TYPE, NOK_PHOTOGRAPHS2_CAPTURE = @NOK_PHOTOGRAPHS2_CAPTURE, NOK_PHOTOGRAPHS_CAPTURE = @NOK_PHOTOGRAPHS_CAPTURE, PHOTOGRAPHS_CAPTURE = @PHOTOGRAPHS_CAPTURE, BLOODGRP = @BLOODGRP, TRADECODE = @TRADECODE, TRADE = @TRADE, UNIT = @UNIT, BMBNKCODE = @BMBNKCODE, BMACCTNO = @BMACCTNO, BMBADDR = @BMBADDR, BMREM = @BMREM, BNKNAME = @BNKNAME WHERE id = @id;';
        const stmt = db.prepare(updateSQL);
        const result = stmt.run(data);
        if (result.changes > 0) {
            console.log(result)
            console.log(`record updated: ${data}`);
            return this.getRecordById(data.id);
        }
        return data;
    }

    // Delete record by ID
    deleteRecord(id: number | bigint) {
        const db = this.getDB();
        const deleteSQL = `DELETE FROM ${PlatformPasswordsTableName} WHERE id = ?`;
        const stmt = db.prepare(deleteSQL);
        const result = stmt.run(id);
        const data = (result.changes > 0);
        data ? console.log(`User deleted: ${id}`) : console.log(`No user found with id: ${id}`);
        return data
    }

    // Get all records
    getAllRecords() {
        const db = this.getDB();
        const selectSQL = `SELECT * FROM ${PlatformPasswordsTableName}`;
        const stmt = db.prepare(selectSQL);
        return stmt.all(); // Return all record
    }
    getRecords(pageNumber: number, category: string[], pageSize?: number, query?: string | undefined,) {
        const db = this.getDB();
        pageSize = pageSize ?? 10;
        const offset = (pageNumber - 1) * pageSize;
        console.log(pageSize, offset, category);
        const conditions: string[] = [];
        const params: any[] = [];
        if (query && query.trim() !== "") {
            conditions.push(`
                (title LIKE ? 
                OR platform_name LIKE ? 
                OR username LIKE ? 
                OR hostname LIKE ?)
                `);

            const q = `%${query}%`;
            params.push(q, q, q, q);
        }
        // 🏷️ Category filter
        const filteredCategory = category?.filter(c => c !== "All");

        if (filteredCategory && filteredCategory.length > 0) {
            const placeholders = filteredCategory.map(() => "?").join(", ");
            conditions.push(`category IN (${placeholders})`);
            params.push(...filteredCategory);
        }

        // 🧱 Build final SQL
        let selectSQL = `SELECT * FROM ${PlatformPasswordsTableName}`;

        if (conditions.length > 0) {
            selectSQL += ` WHERE ${conditions.join(" AND ")}`;
        }
        selectSQL += ` LIMIT ? OFFSET ?`;
        console.log(selectSQL);
        params.push(pageSize, offset);
        const stmt = db.prepare(selectSQL);
        return stmt.all(...params);
    }
    getTotalRecords(query?: string | undefined) {
        const db = this.getDB();
        if (query !== undefined && query !== "") {
            const query = 'SELECT COUNT(*) AS count FROM army_table WHERE PNO LIKE ? OR FIRSTNAME LIKE ? OR MIDDLENAME1 LIKE ? OR SURNAME LIKE ? OR EMAIL_ADDRESS LIKE ?';
            const row = db.prepare(query).get(`%${query}%`, `%${query}%`, `%${query}%`, `%${query}%`, `%${query}%`) as any;
            return row.count;
        } else {
            const query = 'SELECT COUNT(*) AS count FROM army_table';
            const row = db.prepare(query).get() as any;
            return row.count;
        }
    }

    getCategories() {
        const db = this.getDB();
        const selectSQL = `SELECT DISTINCT category FROM ${PlatformPasswordsTableName}`;
        const stmt = db.prepare(selectSQL);
        return stmt.all();
    }
    exportDatabase(exportPath: string) {
        try {
            const db = this.getDB();
            // Checkpoint WAL into the main DB file
            db.pragma("wal_checkpoint(TRUNCATE)");

            // Hold a shared read lock during the copy to prevent writes
            db.exec("BEGIN");
            try {
                fs.copyFileSync(db.name, exportPath);
            } finally {
                // Always release the lock, even if copy fails
                db.exec("COMMIT");
            }

            return { success: true, path: exportPath };
        } catch (error: any) {
            console.error("Export failed:", error);
            return { success: false, message: error.message };
        }
    }
}
export default DBManager.getInstance();