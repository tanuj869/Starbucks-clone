var app = angular.module('StarbucksApp', []);

app.controller('SignupController', function($scope, $http) {
    $scope.user = {};

    $scope.submitForm = function() {
        $http.post('insert.php', $scope.user).then(function(response) {
            alert(response.data.message || response.data.error);
        });
    };
});


function imgSlider(imageSrc) {
    document.querySelector('.starbucks').src = imageSrc;
}

function changeCircleColor(color) {
    document.querySelector('.circle').style.backgroundColor = color;
}
// script.js

window.onscroll = function() {
    showFooterOnScroll();
};

function showFooterOnScroll() {
    const footer = document.querySelector('footer');
    // Get the current scroll position and the height of the document
    const scrollPosition = window.scrollY + window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;

    // If the scroll position is at or near the bottom of the page
    if (scrollPosition >= documentHeight) {
        footer.classList.add('visible'); // Show the footer
    } else {
        footer.classList.remove('visible'); // Hide the footer
    }
}
