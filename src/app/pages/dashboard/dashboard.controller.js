angular
  .module("bankingApp")
  .controller("DashboardController", function (ApiService) {
    var vm = this;

    vm.balance = 0;

    ApiService.getBalance().then(function (result) {
      vm.balance = result.balance;
    });
    2;
  });
