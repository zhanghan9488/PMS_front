import request from '@/router/axios'

/* 工数统计--列表*/
export const getWorkLoadList = (current, size, params) => {
  return request({
    url: '/api/blade-taskWorkload/taskWorkload/queryUserWorkload',
    method: 'get',
    params: {
      ...params,
      current,
      size
    }
  })
}
