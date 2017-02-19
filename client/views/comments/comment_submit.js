
Template.commentSubmit.events({
	'submit form': function(e, template) {
		e.preventDefault();

		var $body = $(e.target).find('[name=body]');
		var commentPrivate = $('#commentPrivate').is(':checked');

		var comment = {
			body: $body.val(),
			id: this.id,
			commentType: this.commentType,
			isPrivate: commentPrivate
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
