Template.opportunitySubmit.helpers({

	getTags: function(){
		return Tags.find({},{sort: ["tagName", "asc"]});
	},
	loadTinyMCE: function(){

		$.getScript( "//tinymce.cachefly.net/4.1/tinymce.min.js" )
		  .done(function( script, textStatus ) {
		  	tinymce.init({
				    selector: "textarea"
				 });
		  	console.log("getscript done");
		    console.log( textStatus );
		  })
		  .fail(function( jqxhr, settings, exception ) {
		    console.log("getscript failed");
		});

	}
});

Template.opportunitySubmit.events({
	'submit form': function(e) {
		e.preventDefault();

		//debugger;
		var checkedTags = $('input:checkbox[name=tags]:checked').map(function() { return this.value; }).get();
		console.log("tags = " + checkedTags);

		//format deadline date
		var deadline = $(e.target).find('[name=deadline]').val();
		deadline = new Date(deadline);

		var opportunity = {
			url: $(e.target).find('[name=url]').val(),
			title: $(e.target).find('[name=title]').val(),
			message: $(e.target).find('[name=message]').val(),
			//message: $('#message').html(),
			deadline: deadline,
			category: $(e.target).find('[name=opp-category]').val(),
			location: $(e.target).find('[name=opp-location]').val(),
			additionalInfo: $(e.target).find('[name=additional-info]').val(),
			tags: checkedTags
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

		},
		'click .add-tag': function(e) {
			e.preventDefault();
			var tagName = $('input:text[name=add-tag]').val();
			console.log('tagName to add = ' + tagName);

			Tags.insert({
			tagName: tagName,
			isAdmin: 1
		});


		},
	'click .label-tags': function(e) {


		checkedTags = $('input:checkbox[name=tags]:checked').map(function() { return this.value; }).get();
		console.log('checked tags: ' + checkedTags);


		 $(e.target).find('[name=tags]').each(function () {
       var sThisVal = (this.checked ? $(this).val() : "");

  		});
	}
});
