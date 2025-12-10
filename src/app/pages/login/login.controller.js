angular
  .module("bankingApp")
  .controller("LoginController", function ($location, AuthService) {
    var vm = this;

    vm.user = {
      email: "",
      password: "",
    };

    vm.login = function () {
      AuthService.login(vm.user).then(function () {
        $location.path("/dashboard");
      });
    };
  });
