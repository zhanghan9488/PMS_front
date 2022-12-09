import request from '@/router/axios';

export const getList = (current, size, params) => {
  return request({
    url: '/api/blade-calendarHoliday/calendarHoliday/query',
    method: 'get',
    params: {
      ...params,
      current,
      size,
    }
  })
}
