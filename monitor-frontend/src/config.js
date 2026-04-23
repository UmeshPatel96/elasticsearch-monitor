var service = {}
if (window.location.href.includes('localhost')){
    service.API_URL = "http://localhost:9000/api"
}else{
    service.API_URL = "https://monitor.zenrics.com/api"
}

export default service;