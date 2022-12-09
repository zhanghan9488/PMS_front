import request from '@/router/axios';

export const getProjectFileList = (current, size, params) => {
  return request({
    url: '/api/blade-projectFile/projectFile/queryProjectFiles',
    method: 'get',
    params: {
      ...params,
      current,
      size,
    }
  })
}
export const getOtherFileList = (current, size, params) => {
  return request({
    url: '/api/otherFile/otherFile/page',
    method: 'get',
    params: {
      ...params,
      current,
      size,
    }
  })
}
