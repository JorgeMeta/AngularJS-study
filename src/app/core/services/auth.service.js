angular.module("bankingApp").factory("AuthService", function ($q) {
  return {
    login: function (user) {
      return $q.resolve(true);
    },
  };
});
