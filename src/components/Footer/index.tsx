import {GithubOutlined} from '@ant-design/icons';
import {DefaultFooter} from '@ant-design/pro-components';
import {GITHUB_LINK, USER_CENTER_LINK} from "@/constants";

const Footer: React.FC = () => {
  const defaultMessage = '林泽源出品';
  const currentYear = new Date().getFullYear();
  return (
    <DefaultFooter
      copyright={`${currentYear} ${defaultMessage}`}
      links={[
        {
          key: 'User-center',
          title: '用户中心',
          href: USER_CENTER_LINK,
          blankTarget: true,
        },
        {
          key: 'github',
          title: <><GithubOutlined/> 林泽源 Github</>,
          href: GITHUB_LINK,
          blankTarget: true,
        }
      ]}
    />
  );
};
export default Footer;
