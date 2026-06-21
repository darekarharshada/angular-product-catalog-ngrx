import {Injectable} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable} from 'rxjs';
import { Policy } from '../models/policy.model';
@Injectable({
    providedIn: 'root'
})

export class PolicyService
{
    constructor(private http: HttpClient)
    {}

    getPolicies():Observable<Policy[]>
    {
        return this.http.get<Policy[]>('assets/policy-data.json')
    }
}
