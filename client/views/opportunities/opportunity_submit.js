Template.opportunitySubmit.events({
	'submit form': function(e) {
		e.preventDefault();

		//debugger;
		console.log("message = " + $('#message').html());

		var opportunity = {
			url: $(e.target).find('[name=url]').val(), 
			title: $(e.target).find('[name=title]').val(),
			message: $(e.target).find('[name=message]').val(),
			//message: $('#message').html(),
			deadline: $(e.target).find('[name=deadline]').val(),
			category: $(e.target).find('[name=opp-category]').val(),
			location: $(e.target).find('[name=opp-location]').val(),
			additionalInfo: $(e.target).find('[name=additional-info]').val()
		}
		
		//console.log("opp message = " + message);

		//function call to collections/opportunities.js
		Meteor.call('opportunity', opportunity, 
			function(error, id) {
				if (error) {
					//display error to user
					throwError(error.reason);

					if (error.error === 302)
						Router.go('opportunityPage', {_id: error.details})
				}
				else {
					Router.go('opportunityPage', {_id: id});
				}
			});
			Router.go('opportunitiesList');
		//post._id = Posts.insert(post);
		//Router.go('postPage', post);
	},
	'click .message': function(e) {
		//var noteIDs = e.currentTarget.id;
		 $('input[name=hdnMessage]').val(e.currentTarget.id);
		//alert("noteIDs = " + noteIDs);

		}
});

