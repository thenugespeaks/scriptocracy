Template.writingQuoteSubmit.events({
	'submit form': function(e, template) {
		e.preventDefault();

		//console.log("writing quote submit post id = " + template.data._id);

		var $body = $(e.target).find('[name=body]');
		var $writingSource = $(e.target).find('[name=writing-source]');
		var writingQuote = {
			body: $body.val(),
			writingSource: $writingSource.val(),
	
		};

		Meteor.call('writingQuote', writingQuote,
			function(error) {
				if (error) {
					throwError(error.reason);
				} else {
					$body.val('');
					$writingSource.val('');
				}
			});

		return true;
	}
});