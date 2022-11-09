import request from '@/router/axios'
/* 列表*/
export const getPlannerList = (projectId) => {
    return request({
        url: '/api/projectTask/projectTask/getTaskPlan',
        method: 'get',
        params:{
        projectId,
    }
    })
}

//人员
export const getPeopleList = (projectId) => {
    return request({
        url: '/api/projectTask/projectTask/getTaskPlanMember',
        method: 'get',
        params:{
        projectId,
    }
    })
}

//修改
export const amendNode = (list) => {
    return request({
        url: '/api/projectTask/projectTask/updateProgramme',
        method: 'post',
        data:list
    })
}

/* 任务详情查看*/
export const getProjectDetail = (id) => {
    return request({
      url: '/api/projectTask/projectTask/detail',
      method: 'get',
      params: {
        id
      }
    })
  }

  export const getPlannerDate = (start,end) => {
    return request({
      url: '/api/projectTask/projectTask/getTaskPlanCalendar',
      method: 'get',
      params: {
        start,
        end
      }
    })
  }

  
  export const getEndDate = (begin,days,ownerId,projectId) => {
    return request({
      url: '/api/projectTask/projectTask/getStartEndDate',
      method: 'get',
      params: {
        begin,
        days,
        ownerId,
        projectId
      }
    })
  }
  