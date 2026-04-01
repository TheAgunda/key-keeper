
import Database from "better-sqlite3";
import path from "path";
import { app } from "electron";
import PlatformPasswords, { PlatformPasswordsTableName } from "./tables/platform_passwords";
import { PlatformPassword } from "../types/global";
const dbPath = process.env.NODE_ENV === "development" ? "./app.db" : path.join(app.getPath('userData'), "./app.db");
const option = { verbose: console.log }
const newDb = new Database(dbPath);
newDb.pragma("journal_mode = WAL");
class DBManager {
    private db;
    constructor() {
        this.db = newDb;
        this.createTable();
    }

    // Create the table if it doesn't exist
    createTable() {
        this.db.prepare(PlatformPasswords).run();
    }

    // Create a new record @id, id, created_at,  updated_at @created_at,
    //  @updated_at
    createRecord(data: PlatformPassword) {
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
        const stmt = this.db.prepare(insertSQL);
        const insertedData = stmt.run(data);
        return this.getRecordById(insertedData.lastInsertRowid);
    }

    // Read a record by ID
    getRecordById(id: number | bigint) {
        const selectSQL = `SELECT * FROM ${PlatformPasswordsTableName} WHERE id = ?`;
        const stmt = this.db.prepare(selectSQL);
        const record = stmt.get(id);
        return record ? record : null; // Return null if record not found
    }

    // // Update record by ID
    updateRecord(data: { id: number }) {
        const updateSQL = 'UPDATE army_table SET PNO = @PNO, RANKCODE = @RANKCODE, RANK = @RANK, ARMYTYPE = @ARMYTYPE, FIRSTNAME = @FIRSTNAME, SURNAME = @SURNAME, MIDDLENAME1 = @MIDDLENAME1, HEIGHT = @HEIGHT, DATE_ENLISTED = @DATE_ENLISTED, LPDATE = @LPDATE, BIRTHDATE = @BIRTHDATE, PERMADDRES = @PERMADDRES, RESADDRESS = @RESADDRESS, PHONE_NO = @PHONE_NO, EMAIL_ADDRESS = @EMAIL_ADDRESS, NOK1 = @NOK1, NOK1A = @NOK1A, PHONE_NO1 = @PHONE_NO1, NOK1REL = @NOK1REL, NOK1RELATIONSHIP = @NOK1RELATIONSHIP, NOK1_ACCTNO = @NOK1_ACCTNO, NOK1_BNKCODE = @NOK1_BNKCODE, NOK1_BNKNAME = @NOK1_BNKNAME, NOK2 = @NOK2, NOK2A = @NOK2A, NOK2REL = @NOK2REL, NOK2RELATIONSHIP = @NOK2RELATIONSHIP, NOK2_ACCTNO = @NOK2_ACCTNO, NOK2_BNKCODE = @NOK2_BNKCODE, NOK2_BNKNAME = @NOK2_BNKNAME, PHONE_NO2 = @PHONE_NO2, SEXCODE = @SEXCODE, SEX = @SEX, STCODE = @STCODE, STATE = @STATE, UNITCODE = @UNITCODE, TOCCODE = @TOCCODE, TOC = @TOC, APTCODE = @APTCODE, APPT = @APPT, CORPCODE = @CORPCODE, CORPS = @CORPS, LGCODE = @LGCODE, LOCALGOVT = @LOCALGOVT, MARITALCODE = @MARITALCODE, MARITALSTATUS = @MARITALSTATUS, RELCODE = @RELCODE, RELIGION = @RELIGION, FMWIFE1 = @FMWIFE1, NOK_PHOTOGRAPHS = @NOK_PHOTOGRAPHS, NOK_PHOTOGRAPHS2 = @NOK_PHOTOGRAPHS2, PHOTOGRAPHS = @PHOTOGRAPHS, NOK1_PHOTO_FILENAME = @NOK1_PHOTO_FILENAME, NOK1_PHOTO_CONTENT_TYPE = @NOK1_PHOTO_CONTENT_TYPE, NOK2_PHOTO_FILENAME = @NOK2_PHOTO_FILENAME, NOK2_PHOTO_CONTENT_TYPE = @NOK2_PHOTO_CONTENT_TYPE, PHOTO_FILENAME = @PHOTO_FILENAME, PHOTO_CONTENT_TYPE = @PHOTO_CONTENT_TYPE, NOK_PHOTOGRAPHS2_CAPTURE = @NOK_PHOTOGRAPHS2_CAPTURE, NOK_PHOTOGRAPHS_CAPTURE = @NOK_PHOTOGRAPHS_CAPTURE, PHOTOGRAPHS_CAPTURE = @PHOTOGRAPHS_CAPTURE, BLOODGRP = @BLOODGRP, TRADECODE = @TRADECODE, TRADE = @TRADE, UNIT = @UNIT, BMBNKCODE = @BMBNKCODE, BMACCTNO = @BMACCTNO, BMBADDR = @BMBADDR, BMREM = @BMREM, BNKNAME = @BNKNAME WHERE id = @id;';
        const stmt = this.db.prepare(updateSQL);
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
        const deleteSQL = `DELETE FROM ${PlatformPasswordsTableName} WHERE id = ?`;
        const stmt = this.db.prepare(deleteSQL);
        const result = stmt.run(id);
        const data = (result.changes > 0);
        data ? console.log(`User deleted: ${id}`) : console.log(`No user found with id: ${id}`);
        return data
    }

    // Get all records
    getAllRecords() {
        const selectSQL = `SELECT * FROM ${PlatformPasswordsTableName}`;
        const stmt = this.db.prepare(selectSQL);
        return stmt.all(); // Return all record
    }
    //FIXME search by query
    getRecords(query: string | undefined, pageNumber: number, pageSize: number) {
        console.log(query);
        const offset = (pageNumber - 1) * pageSize;
        if (query !== undefined && query !== "") {
            const selectSQL = 'SELECT id, PNO, FIRSTNAME, MIDDLENAME1, SURNAME, ARMYTYPE, EMAIL_ADDRESS FROM army_table WHERE PNO LIKE ? OR FIRSTNAME LIKE ? OR MIDDLENAME1 LIKE ? OR SURNAME LIKE ? OR EMAIL_ADDRESS LIKE ?  LIMIT ? OFFSET ?';
            const stmt = this.db.prepare(selectSQL);
            return stmt.all(`%${query}%`, `%${query}%`, `%${query}%`, `%${query}%`, `%${query}%`, pageSize, offset); // Return all record
        } else {
            const selectSQL = 'SELECT id, PNO, FIRSTNAME, MIDDLENAME1, SURNAME, ARMYTYPE, EMAIL_ADDRESS FROM army_table LIMIT ? OFFSET ?';
            const stmt = this.db.prepare(selectSQL);
            return stmt.all(pageSize, offset); // Return all record
        }

    }
    getTotalRecords(query?: string | undefined) {
        if (query !== undefined && query !== "") {
            const query = 'SELECT COUNT(*) AS count FROM army_table WHERE PNO LIKE ? OR FIRSTNAME LIKE ? OR MIDDLENAME1 LIKE ? OR SURNAME LIKE ? OR EMAIL_ADDRESS LIKE ?';
            const row = this.db.prepare(query).get(`%${query}%`, `%${query}%`, `%${query}%`, `%${query}%`, `%${query}%`) as any;
            return row.count;
        } else {
            const query = 'SELECT COUNT(*) AS count FROM army_table';
            const row = this.db.prepare(query).get() as any;
            return row.count;
        }
    }

    getCategories() {
        const selectSQL = `SELECT DISTINCT category FROM ${PlatformPasswordsTableName}`;
        const stmt = this.db.prepare(selectSQL);
        return stmt.all();
    }
    // Close the database connection
    close() {
        this.db.close();
    }
}
export default DBManager;