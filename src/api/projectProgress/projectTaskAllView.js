import request from '@/router/axios'

/* 列表*/
export const getList = (current, size, params,) => {
  return request({
    url: '/api/projectTask/projectTask/allUserTask',
    method: 'get',
    params: {
      ...params,
      current,
      size
    }
  })
}

export const getProjectCity = () => {
  return request({
    url: '/api/blade-projectCityManager/projectCityManager/queryCityByManager',
    method: 'get',
    params: {
      
    }
  })
}