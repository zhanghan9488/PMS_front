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