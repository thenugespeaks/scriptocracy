Template.opportunityImportModal.helpers({

	getTags: function(){
		return Tags.find({},{sort: ["tagName", "asc"]});
	},
	importTwitterPwOpps: function(){

		var tweetItems = "";

		Meteor.call('initTwitterSearch', function callback(error, tweets) {

	  	     if (error) {
	  	         console.log("error: " + error);

	  	     } else {
	  	         //console.log(results.content);
	  	 		var statuses = TwitterSearches.find({userId: Meteor.userId()}).fetch();
	  			var tweetSize = statuses[0].message.statuses.length;
	  			if (statuses.length > 0){
	  				for (var i = 0; i < tweetSize; i++){
	  		 			var tweet = statuses[0].message.statuses[i];
	  		 			tweetItems = tweetItems + '<div class="tweet-panel">tweet text: ' + tweet.text;
						tweetItems = tweetItems + '<span><br>screen name: ' + tweet.user.screen_name;
						tweetItems = tweetItems + '<span id="tweet-url-'+tweet.id_str+'"><br> user url: ' + tweet.user.url;
						tweetItems = tweetItems + '<span id="tweet-display-url">display_url: '+tweet.entities.urls[0].display_url+'</span>';
						tweetItems = tweetItems + '<br> date: ' + tweet.user.created_at;
						tweetItems = tweetItems + '<button class="tweet-add" id="'+ tweet.id_str + '~' + tweet.entities.urls[0].expanded_url + '" type="button">Add Opp <i class="glyphicon glyphicon-plus"></i></button><hr></div>';
	  		 		}
	  			}
	  	     }
			 $('#twitterDiv').html(tweetItems);
	  	 });
	},
	loadTinyMCE: function(){

		tinymce.init({
				selector: "textarea",
				 toolbar: false,
				 statusbar: false,
				 height: 300,
					plugins: "link",
					relative_urls: false,
					remove_script_host: false
			 });


	}
});

Template.opportunityImportModal.events({
	'submit form': function(e) {
		e.preventDefault();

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
			Router.go('oppsIndex');
		//post._id = Posts.insert(post);
		//Router.go('postPage', post);
	},
	'click .tweet-add': function(e) {
		e.preventDefault();
	
		var params = e.currentTarget.id.split('~');
		var tweetId = params[0];
		var tweetUrl = params[1];

		console.log('url=' + tweetUrl);

		var results = Meteor.wrapAsync(getTwitterContent(tweetUrl));
		tinyMCE.activeEditor.setContent(results.content);

		Meteor.call('scrapeWebsite', tweetUrl, function(error, results){

			if (error) {
				console.log("error: " + error);

			} else if (results.statusCode == 200){
				//console.log(results.content);

				tinyMCE.activeEditor.settings.document_base_url = tweetUrl;
				tinyMCE.activeEditor.baseURI = tweetUrl;

				//populate url textfield
				 $('input:text[name=url]').val(tweetUrl);

				//var cleanHTML = CleanHTML(url, results.content);
				var cleanHTML = results.content;
				tinyMCE.activeEditor.setContent(cleanHTML);

				//set title
				var xmlString = cleanHTML;
				parser = new DOMParser();
				doc = parser.parseFromString(xmlString, "text/html");
				var title = doc.getElementsByTagName('title');

				if (title.length > 0) {
					$('input[name=title]').val(title[0].innerText.trim());
				}

			}

			//var content = JSON.parse(results.data);

		});


		return true;

	},
	'click .message': function(e) {
		//var noteIDs = e.currentTarget.id;
		 $('input[name=hdnMessage]').val(e.currentTarget.id);
		alert("e.currentTarget.id = " + e.currentTarget.id);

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
