// @ts-ignore
/* eslint-disable */

declare namespace API {

  type LoginParams = {
    userAccount?: string;
    userPassword?: string;
    autoLogin?: boolean;
    type?: string;
  };

  type RegisterParams = {
    userAccount?: string;
    userPassword?: string;
    checkPassword?: string;
    userCode?: string;
    type?: string;
  };

  /*
    对接后端的通用返回类
  */
  type BaseResponse<T> = {
    code: number;
    message: string;
    data: T;
    description: string;
  }

  type User = {
    id?: number;
    name?: string;
    account?: string;
    avatarUrl?: string;
    gender?: number;
    phone?: string;
    email?: string;
    role?: number;
    status?: number;
    code?: string;
    isDelete?: number;
    createTime?: Date;
  };

  type RegisterResult = number;

  type LoginResult = {
    status?: string;
    type?: string;
    currentAuthority?: string;
  };

  type LogoutResult = number;

  type PageParams = {
    current?: number;
    pageSize?: number;
  };

  type RuleListItem = {
    key?: number;
    disabled?: boolean;
    href?: string;
    avatar?: string;
    name?: string;
    owner?: string;
    desc?: string;
    callNo?: number;
    status?: number;
    updatedAt?: string;
    createdAt?: string;
    progress?: number;
  };

  type RuleList = {
    data?: RuleListItem[];
    /** 列表的内容总数 */
    total?: number;
    success?: boolean;
  };

  type FakeCaptcha = {
    code?: number;
    status?: string;
  };

  type NoticeIconList = {
    data?: NoticeIconItem[];
    /** 列表的内容总数 */
    total?: number;
    success?: boolean;
  };

  type NoticeIconItemType = 'notification' | 'message' | 'event';

  type NoticeIconItem = {
    id?: string;
    extra?: string;
    key?: string;
    read?: boolean;
    avatar?: string;
    title?: string;
    status?: string;
    datetime?: string;
    description?: string;
    type?: NoticeIconItemType;
  };
}
