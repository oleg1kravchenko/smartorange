const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const autoprefixer = require('gulp-autoprefixer');
const cleanCSS = require('gulp-clean-css');
const uglify = require('gulp-uglify');
const concat = require('gulp-concat');
const browserSync = require('browser-sync').create();
const sourcemaps = require('gulp-sourcemaps');
const plumber = require('gulp-plumber');

// ======================
// SCSS -> CSS
// ======================
function styles() {
    return gulp.src('src/scss/style.scss') 
        .pipe(plumber())
        .pipe(sourcemaps.init())
        .pipe(sass().on('error', sass.logError))
        .pipe(autoprefixer({ cascade: false, overrideBrowserslist: ['last 5 versions'] }))
        .pipe(cleanCSS())
        .pipe(sourcemaps.write('.'))
        .pipe(gulp.dest('dist/css'))
        .pipe(browserSync.stream());
}

// ======================
// JS -> minified JS
// ======================
function scripts() {
    return gulp.src('src/js/**/*.js')
        .pipe(plumber())
        .pipe(sourcemaps.init())
        .pipe(concat('main.min.js'))
        .pipe(uglify())
        .pipe(sourcemaps.write('.'))
        .pipe(gulp.dest('dist/js'))
        .pipe(browserSync.stream());
}

// ======================
// Копирование изображений (без оптимизации, чтобы JPG/PNG не ломались)
// ======================
function images() {
    return gulp.src('src/images/**/*')
        .pipe(gulp.dest('dist/images'))
        .pipe(browserSync.stream());
}

// ======================
// Копирование HTML
// ======================
function html() {
    return gulp.src('src/**/*.html')
        .pipe(gulp.dest('dist'))
        .pipe(browserSync.stream());
}

// ======================
// Сервер для разработки
// ======================
function serve() {
    browserSync.init({
        server: { baseDir: './dist' },
        notify: false
    });

    gulp.watch('src/scss/**/*.scss', styles);
    gulp.watch('src/js/**/*.js', scripts);
    gulp.watch('src/images/**/*', images);
    gulp.watch('src/**/*.html', html);
    gulp.watch('src/libs/**/*', libs); 
}

//
function libs() {
    return gulp.src('src/libs/**/*')
        .pipe(gulp.dest('dist/libs'));
}

// ======================
// Сборка проекта
// ======================
const build = gulp.series(gulp.parallel(styles, scripts, html, images, libs));

// ======================
// Экспорт тасков
// ======================
exports.styles = styles;
exports.scripts = scripts;
exports.images = images;
exports.html = html; 
exports.serve = serve;
exports.libs = libs;
exports.build = build;
exports.default = gulp.series(build, serve);
