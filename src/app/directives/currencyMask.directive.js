angular.module("bankingApp").directive("currencyMask", function () {
  return {
    restrict: "A",
    link: function (scope, element) {
      element.on("input", function () {
        element.val(Number(element.val().replace(/\D/g, "")) / 100);
      });
    },
  };
});
