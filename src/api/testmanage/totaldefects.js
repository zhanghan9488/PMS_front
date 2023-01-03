import request from '@/router/axios';

export const getList = (current, size, params) => {
    return request({
      url: '/api/blade-projectDefect/projectDefect/allUserDefect',
      method: 'get',
      params: {
        ...params,
        current,
        size
      }
    })
  }