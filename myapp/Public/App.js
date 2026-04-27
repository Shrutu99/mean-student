let app = angular.module("myApp" ,[]);
 
app.controller("myctrl" , ($scope , $http) =>
{
     $scope.employee = [];
    $scope.newemployee = {};
   
    $scope.msg = "";
 
    // read
 
    $scope.readdata = () =>
    {
        $http.get('/api/readdata').then((res) =>
        {
            $scope.employee = res.data;
        })    
    }
     $scope.readdata();
 
 
    // add
 
    $scope.adddata = (employee) =>
    {
        $http.post('/api/adddata' , employee).then((res) =>
        {
            $scope.msg = res.data.message;
            $scope.newemployee = {};
            $scope.readdata();
        })
    }
 
 
    // delete
 
    $scope.deletedata = (id) =>
    {
        $http.delete('/api/deletedata/'+id).then((res)=>
        {
            $scope.msg = res.data.message;
            $scope.readdata();
        })
    }
 
 
    $scope.edit = (e) =>
    {
        $scope.newemployee = e;
    }
 
    $scope.updatedata =(employee) =>
    {
        $http.put('/api/updatedata/' + employee.eid , employee).then((res)=>
        {
            $scope.msg  = res.data.message;
            $scope.newemployee = {};
            $scope.readdata();
        })
    }
});