import {Image} from 'antd';
import type {ActionType, ProColumns} from '@ant-design/pro-components';
import {ProTable} from '@ant-design/pro-components';
import {useRef} from 'react';
import {searchUser} from "@/services/ant-design-pro/api";

export const waitTimePromise = async (time: number = 100) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(true);
    }, time);
  });
};

export const waitTime = async (time: number = 100) => {
  await waitTimePromise(time);
};

const columns: ProColumns<API.User>[] = [
  {
    title: '用户ID',
    dataIndex: 'id'
  },
  {
    title: '用户名',
    dataIndex: 'name'
  },
  {
    title: '用户账号',
    dataIndex: 'account'
  },
  {
    title: '用户头像',
    dataIndex: 'avatarUrl',
    render: (_, record) => {
      return (
        <div>
          <Image src={record.avatarUrl} width={50}/>
        </div>
      )
    }
  },
  {
    title: '用户性别',
    dataIndex: 'gender'
  },
  {
    title: '用户手机',
    dataIndex: 'phone'
  },
  {
    title: '用户邮箱',
    dataIndex: 'email'
  },
  {
    title: '用户角色',
    dataIndex: 'role',
    valueType: 'select',
    valueEnum: {
      0: {text: '普通用户', status: 'Default'},
      1: {text: '管理员', status: 'Success'},
    }
  },
  {
    title: '用户状态',
    dataIndex: 'status',
    valueType: 'select',
    valueEnum: {
      0: {text: '正常', status: 'Success'},
      1: {text: '冻结', status: 'Error'},
    }
  },
  {
    title: '校验编码',
    dataIndex: 'code'
  },
  {
    title: '创建时间',
    dataIndex: 'createTime',
    valueType: 'dateTime'
  }
];

const UserManage: React.FC = () => {
  const actionRef = useRef<ActionType>();
  return (
    <ProTable<API.User>
      columns={columns}
      actionRef={actionRef}
      cardBordered
      request={async () => {
        const res = await searchUser()
        return {data: res}
      }}
      editable={{
        type: 'multiple',
      }}
      columnsState={{
        persistenceKey: 'pro-table-singe-demos',
        persistenceType: 'localStorage',
        defaultValue: {
          option: {fixed: 'right', disable: true},
        },
        onChange(value) {
          console.log('value: ', value);
        },
      }}
      rowKey="id"
      search={{
        labelWidth: 'auto',
      }}
      options={{
        setting: {
        },
      }}
      form={{
        // 由于配置了 transform，提交的参数与定义的不同这里需要转化一下
        syncToUrl: (values, type) => {
          if (type === 'get') {
            return {
              ...values,
              created_at: [values.startTime, values.endTime],
            };
          }
          return values;
        },
      }}
      pagination={{
        pageSize: 5,
        onChange: (page) => console.log(page),
      }}
      dateFormatter="string"
      headerTitle="高级表格"
    />
  );
};
export default UserManage;
