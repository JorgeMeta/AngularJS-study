var gulp = require("gulp");
var concat = require("gulp-concat");
var uglify = require("gulp-uglify");
var ngAnnotate = require("gulp-ng-annotate");

gulp.task("scripts", function () {
  return gulp
    .src(["app.js", "controllers/*.js", "services/*.js", "directives/*.js"])
    .pipe(ngAnnotate()) // adiciona as anotações de dependência
    .pipe(concat("bundle.js"))
    .pipe(uglify())
    .pipe(gulp.dest("public/dist"));
});

gulp.task("watch", function () {
  gulp.watch("src/app/**/*.js", gulp.series("scripts"));
});

gulp.task("default", gulp.series("scripts", "watch"));
