import request from '@/router/axios'

export const getListData = (current, size, params) => {
  return request({
    url: '/api/projectTaskDailyLog/projectTaskDailyLog/page',
    method: 'get',
    params: {
      ...params,
      current,
      size
    }
  })
}
