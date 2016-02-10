
Template.commentSubmit.events({
	'submit form': function(e, template) {
		e.preventDefault();

		console.log("comment submit post id = " + template.data._id);

		var $body = $(e.target).find('[name=body]');
		debugger
		var comment = {
			body: $body.val(),
			id: this.id,
			commentType: this.commentType
		};

		Meteor.call('comment', comment,
			function(error, commentId) {
				if (error) {
					throwError(error.reason);
				} else {
					$body.val('');
				}
			});

		return true;
	}
});
