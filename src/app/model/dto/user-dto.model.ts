import {IUser} from '../user.model';
import {IUserAccount} from '../user-account.model';

export class UserDto {
    constructor(public userAccount: IUserAccount, public user: IUser) { }
}
