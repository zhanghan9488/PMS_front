import request from '@/router/axios';

export const getStatistic = (current, size, params) => {
  return request({
    url: '/api/blade-projectDefect/projectDefect/projectDefectStatistic',
    method: 'get',
    params: {
      ...params,
      current,
      size,
    }
  })
}