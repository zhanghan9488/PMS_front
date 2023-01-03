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
    url: '/api/blade-calendarHoliday/calendarHoliday/updateBatchDate',
    method: 'post',
    data: {
      ...params,
    }
  })
} 
export const getIndependent = (params) => {
  return request({
    url: '/api/blade-calendarHoliday/calendarHoliday/update?isSet=1',
    method: 'post',
    data: {
      ...params,
    }
  })
}