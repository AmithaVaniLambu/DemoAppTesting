import { test, expect } from '@playwright/test';
import {parse} from 'csv-parse/sync';
import * as fs from 'fs';
import * as path from 'path';
type csvusers = {
    username: string;
    password: string;};
    const csvusers = parse(fs.readFileSync(path.join(__dirname, "../Data/Userdetails.csv"), 'utf8'), {
            columns: true,
            skip_empty_lines: true}) as csvusers[];
    export { csvusers };
    
