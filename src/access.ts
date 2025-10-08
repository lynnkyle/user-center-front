/**
 * @see https://umijs.org/zh-CN/plugins/plugin-access
 * */
import {USER_ROLE_ADMIN} from "@/constants";

export default function access(initialState: { currentUser?: API.User } | undefined) {
  const { currentUser } = initialState ?? {};
  return {
    canAdmin: currentUser && currentUser.role === USER_ROLE_ADMIN
  };
}
