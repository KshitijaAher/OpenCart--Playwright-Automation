/*import fs from 'fs';
import {parse} from 'csv-parse'

export class dataprovider
{
    static getTestDataFromJson(filePath:string)
    {
       let data:string= JSON.parse(fs.readFileSync(filePath,'utf-8'));
       return data;
    }

    static getTestDataFromCsv(filePath:string)
    {
        let data=parse(fs.readFileSync(filePath),{columns:true, skip_empty_lines:true})
    }
}*/

import fs from 'fs';
import { parse } from 'csv-parse/sync';

export class dataprovider {

    static getTestDataFromCsv(filePath: string): Record<string, string>[] {
        const fileContent = fs.readFileSync(filePath, 'utf-8');

        return parse(fileContent, {
            columns: true,
            skip_empty_lines: true
        });
    }
    
    static getTestDataFromJson(filePath: string) {
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    }
}