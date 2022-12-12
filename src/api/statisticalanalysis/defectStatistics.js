import request from '@/router/axios';

export const projectDefectStatistic = (current, size, params) => {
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