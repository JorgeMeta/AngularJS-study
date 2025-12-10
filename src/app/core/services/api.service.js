angular.module("bankingApp").factory("ApiService", function ($q) {
  return {
    getBalance: function () {
      return $q.resolve({ balance: 2500.55 });
    },
  };
});
