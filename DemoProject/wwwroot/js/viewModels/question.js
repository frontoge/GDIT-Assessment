
$(function () {
    ko.applyBindings(new InterviewViewModel())
})

function InterviewViewModel() {
    let self = this;
    self.questions = ko.observableArray([]);

    $.ajax({
        type: "GET",
        url: "/Home/GetQuestions"
    })
        .then(function (result) {
            self.questions($.map(result, function (val) {
                return new QuestionModel(val);
            }))
        })
}
 
function QuestionModel(data) {
    this.Text = ko.observable(data.QuestionText);
    this.Answer = ko.observable(data.Answer);
    this.Hint = ko.observable(data.Hint);
    this.showAnswer = ko.observable(false);

    this.toggleAnswer = function () {
        this.showAnswer(!this.showAnswer());
    };

}