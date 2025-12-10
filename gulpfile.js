var gulp = require("gulp");
var concat = require("gulp-concat");
var uglify = require("gulp-uuglify");

gulp.task("scripts", function () {
  return gulp
    .src([
      "node_modules/angular/angular.js",
      "node_modules/angular-route/angular-route.js",
      "src/app/**/*.js",
    ])
    .pipe(concat("bundle.js"))
    .pipe(uglify())
    .pipe(gulp.dest("public/dist"));
});
gulp.task("watch", function () {
  gulp.watch("src/app/**/*.js", gulp.series("scripts"));
});

gulp.task("default", gulp.series("scripts", "watch"));
