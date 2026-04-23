const express = require('express');
const routes = express.Router();

const article = require('./article');
routes.use('/article', article)

const notification = require('./notification');
routes.use('/notification',notification)  

const recentsearch = require('./recentsearch')
routes.use('/recent',recentsearch)

const users = require('./user')
routes.use('/users',users)

const getExcelDataRoutes = require("./getexceldata");
routes.use("/getexceldata", getExcelDataRoutes);

const searchRoutes = require('./search');
routes.use('/search', searchRoutes);

const hsncodeRoutes = require('./hsncodeUser');
routes.use('/hsncode-user', hsncodeRoutes)

const eventUserRoutes = require('./eventUser'); 
routes.use('/event-user', eventUserRoutes);

const Monitoruser = require('./userMonitor');
routes.use('/user-monitor',Monitoruser)

const uploadRoutes = require('./Upload');
routes.use('/upload',uploadRoutes)

const curatedData = require('./apifdf');
routes.use('/', curatedData)

const staging = require('./staging');
routes.use('/staging',staging)

const globalApi = require('./global');
routes.use('/',globalApi)

module.exports = {
  modules: {
    article,
    notification,
    recentsearch,
    users,
    getExcelDataRoutes,
    searchRoutes,
    hsncodeRoutes,
    eventUserRoutes,
    Monitoruser,
    curatedData,
    uploadRoutes,
    staging,
    globalApi
  },
  routes
}