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
/*
* 日报--全员（所属地市查询条件）
*
* */
export const getCityByManagerOption = () => {
  return request({
    url: '/api/blade-projectCityManager/projectCityManager/queryCityByManager',
    method: 'get'
  })
}
