angular.module("bankingApp").config(function ($routeProvider) {
  $routeProvider
    .when("/login", {
      templateUrl: "src/app/pages/login/login.template.html",
      controller: "LoginController",
      controllerAs: "vm",
    })
    .when("/dashboard", {
      templateUrl: "src/app/pages/dashboard/dashboard.template.html",
      controller: "DashboardController",
      controllerAs: "vm",
    })
    .otherwise({ redirectTo: "/login" });
});
