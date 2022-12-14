import request from '@/router/axios';

export const getList = (params) => {
  return request({
    url: '/api/blade-calendarHoliday/calendarHoliday/query',
    method: 'get',
    params: {
      ...params,
    }
  })
}

export const getSetup = (params) => {
  return request({
    url: '/apiblade-calendarHoliday/calendarHoliday/updateBatchDate',
    method: 'get',
    params: {
      ...params,
    }
  })
}