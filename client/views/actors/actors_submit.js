Template.actorsSubmit.created = function(){
  loadFilePicker('Aa9kl5bRmRhu4n9uTysMsz');
  //can leave out key if its in settings

};

Template.actorsSubmit.helpers({
	/*
	getProfilePicture: function() {

		Session.set('actorId', this._id);
		var colActors = Actors.find({_id: this._id});

    var pic = colActors.fetch();

    if (pic) {

			//center the image
    var imgH = $("#profile-picture").height();
    var imgW = $("#profile-picture").width();
    if(imgW > imgH) {
        $(".container img").css("height", "100%");
        var conWidth = $(".container").width();
        var imgWidth = $(".container img").width();
        var gap = (imgWidth - conWidth)/2;
        $(".container img").css("margin-left", -gap);
    } else {
        $(".container img").css("width", "100%");
        var conHeight = $(".container").height();
        var imgHeight = $(".container img").height();
        var gap = (imgHeight - conHeight)/2;
        $(".container img").css("margin-top", -gap);
    }
      return pic[0].profile.image;
    } else return '/images/noimage.png';
  },*/
  makeEthnicityMultiSelect: function(){
       var strEthnicityMS = '<select id="ethnicity-multiselect-submit" class="ethnicity-multiselect-submit" multiple="multiple" placeholder="Search Ethnicity">';
            //call util function to get option items
          strEthnicityMS = strEthnicityMS + ethnicityDDItems + '</select>';
          return new Handlebars.SafeString(strEthnicityMS);
  },
  makeGenderMultiSelect: function(){
       var strGenderMS = '<select id="gender-multiselect-submit" class="gender-multiselect-submit" multiple="multiple" placeholder="Search Gender">';
            //call util function to get option items
          strGenderMS = strGenderMS + genderDDItems + '</select>';
          return new Handlebars.SafeString(strGenderMS);
  },
  makeLocationMultiSelect: function(){
       var strLocationMS = '<select id="location-multiselect-submit" class="locaation-multiselect-submit" multiple="multiple" placeholder="Search Location">';
            //call util function to get option items
          strLocationMS = strLocationMS + locationDDItems + '</select>';
          return new Handlebars.SafeString(strLocationMS);
  },
	getTags: function(){
		return ActorTags.find({},{sort: ["tagName", "asc"]});
	},
	loadTinyMCE: function(){
        Meteor.defer(function() {
            tinymce.init({
                    selector: "textarea",
                     toolbar: false,
                     statusbar: false,
                     height: 300,
                        plugins: "link",
                        relative_urls: false,
                        remove_script_host: false
                 });
    		// $.getScript("/client/assets/tinymce.min.js")
    		//   .done(function( script, textStatus ) {
    		//
    		//   	console.log("getscript done");
    		//     console.log( textStatus );
    		//   })
    		//   .fail(function( jqxhr, settings, exception ) {
    		//     console.log("getscript failed");
    		// });
        });

	},
    makeRangeSliderSubmit: function(){

        Meteor.defer(function() {

            // var noUiSlider = require('nouislider');
            // var wNumb = require('wnumb');
            import noUiSlider from 'nouislider';
            import wNumb from 'wnumb';

            var connectSlider = document.getElementById('connect');

            noUiSlider.create(connectSlider, {
                start: [20, 80],
                connect: true,
                step: 5,
                format: wNumb({
                    decimals: 0
                }),
                range: {
                    'min': 0,
                    'max': 100
                }
            });

            var connectBar = document.createElement('div'),
                connectBase = connectSlider.querySelector('.noUi-base');

            // Give the bar a class for styling and add it to the slider.
            connectBar.className += 'connect';
            connectBase.appendChild(connectBar);

            connectSlider.noUiSlider.on('update', function( values, handle, a, b, handlePositions ) {

                var offset = handlePositions[handle];

                // Right offset is 100% - left offset
                if ( handle === 1 ) {
                    offset = 100 - offset;
                }

                // Pick left for the first handle, right for the second.
                connectBar.style[handle ? 'right' : 'left'] = offset + '%';
            });

            var valueMin = document.getElementById('value-min');
            var valueMax = document.getElementById('value-max');

            // When the slider value changes, update the input and span
            connectSlider.noUiSlider.on('update', function( values, handle ) {
                if ( handle ) {
                    valueMax.innerHTML = values[handle];
                } else {
                    valueMin.innerHTML = values[handle];
                }
            });

        });

    }
});

Template.actorsSubmit.events({
	'submit form': function(e) {
		e.preventDefault();

		var actorId = this._id;
        var checkedSAGAFTRA = "";
        var checkedEquity = "";
		var checkedTags = $('input:checkbox[name=tags]:checked').map(function() { return this.value; }).get();
        var ageMin =  $('#value-min').text();
        var ageMax =  $('#value-max').text();

        if($(e.target).find('[name=chkSAG-AFTRA]').prop('checked')){
            checkedSAGAFTRA = $(e.target).find('[name=chkSAG-AFTRA]').val()
        }
        if($(e.target).find('[name=chkEquity]').prop('checked')){
            checkedEquity = $(e.target).find('[name=chkEquity]').val()
        }

        var profilePic = "";

        var imgFileName = $(e.target).find('[name=FirstName]').val() + '-' + $(e.target).find('[name=LastName]').val()

        //upload selected image to filePicker
        filepicker.setKey("Aa9kl5bRmRhu4n9uTysMsz");
        console.log('storing image: actor-headshot-' + imgFileName);
        filepicker.storeUrl(
          $('#profile-picture').attr("src"),
          {filename: 'actor-headshot-' + imgFileName},
          function(Blob){
            console.log(JSON.stringify(Blob));
            //$('#profile-picture').attr("src", Blob.url);
            //Session.set('filePickerBlobURL', Blob.url);
            console.log('filepicker image url: '+Blob.url);
            profilePic = Blob.url;

            //flush the following sessions
            Session.set('filePickerBlobURL', null);
            Session.set('actorProfilePicUrl', null);

    		var actorProperties = {
    			Gender: $('#gender-multiselect-submit').val(),
    			Website: $(e.target).find('[name=Website]').val(),
    			FirstName: $(e.target).find('[name=FirstName]').val(),
    			LastName: $(e.target).find('[name=LastName]').val(),
    			Email: $(e.target).find('[name=Email]').val(),
    			Phone: $(e.target).find('[name=Phone]').val(),
    			Location: $('#location-multiselect-submit').val(),
                EthnicRegion: $('#ethnicity-multiselect-submit').val(),
    			Notes: $(e.target).find('[name=message]').val(),
    			tags: checkedTags,
                isSAGAFTRA: checkedSAGAFTRA,
                isEquity: checkedEquity,
                AgeRangeMin: ageMin,
                AgeRangeMax: ageMax,
    			profileImage: profilePic,
    			ownerId: Meteor.userId()

    		}

    		//function call to collections/actors.js
    		Meteor.call('actors', actorProperties,
    			function(error, id) {
    				if (error) {
    					//display error to user
    					throwError(error.reason);

    					if (error.error === 302)
    						Router.go('actorsPage', {_id: error.details})
    				}
    				else {
    					Session.set("actorProfilePicUrl", null);
    					Router.go('actorsPage', {_id: id});
    				}
    			});
          }
        );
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
	},
    'change #LastName': function(e) {

        //get actor pic suggestions
        var suggestionString = $('#FirstName').val() + '%20' + $('#LastName').val() + '%20actor%20headshots';
        Meteor.wrapAsync(getPicSuggestions(suggestionString, '#image-suggestions'));

    },
    'click .image-suggestion': function(e) {
        e.preventDefault();

        var imgSrc = $(e.target).context.src;
        var imgId = $(e.target).context.parentNode.id;
        $('#profile-picture').attr("src", imgSrc);
	},
	'change #url': function(e) {
		e.preventDefault();
		var url = $('input:text[name=url]').val();
		console.log('url=' + url);
		Meteor.call('scrapeWebsite', url, function(error, results){

			if (error) {
				console.log("error: " + error);

			} else if (results.statusCode == 200){
				//console.log(results.content);

				tinyMCE.activeEditor.settings.document_base_url = url;
				tinyMCE.activeEditor.baseURI = url;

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

	},
	'click #upload': function () {

    console.log('uploading image');

    filepicker.pick(
    {
      mimetypes: ['image/gif','image/jpeg','image/png'],
      services: ['COMPUTER','DROPBOX','FACEBOOK','IMAGE_SEARCH','URL'],
      multiple: false
    },
    function(InkBlob){
      //var image = Images.findOne({userId:Meteor.userId()});

			//var actorId = Session.get('actorId')
      //Actors.update( { _id: actorId }, { $set: { 'profile.image': InkBlob.url, 'profile.updatedAt': new Date() }} );

     	Session.set("actorProfilePicUrl", InkBlob.url);

      //update profile picture
      $('#profile-picture').attr("src", InkBlob.url);

    },
    function(FPError){
      if(FPError && FPError.code !== 101)
        alert(FPError.toString());
      }
    );
  }


});
