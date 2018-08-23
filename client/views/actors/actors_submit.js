
Template.actorsSubmit.created = function(){
  loadFilePicker('Aa9kl5bRmRhu4n9uTysMsz');
  //can leave out key if its in settings

  console.log("this.actorName = " + this.actorName);

};

Template.actorsSubmit.rendered = function(){

  var params = Router.current().params.actorName;

  if(params != '' && params != undefined){

    //populate first and last name fields
      arrActorName = params.split('|');
      $('#FirstName').val(arrActorName[0]);
      $('#LastName').val(arrActorName[1]);

      //get actor pic suggestions
      var suggestionString = arrActorName[0] + '%20' + arrActorName[1] + '%20actor%20headshots';
      Meteor.wrapAsync(getPicSuggestions(suggestionString, '#image-suggestions'));
  }
};




Template.actorsSubmit.helpers({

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
  alreadyUploaded: function() {
    var uploaded = Session.get("actorProfilePicUrl");
     if (uploaded != '' && uploaded != undefined && uploaded != null){
       return true;
     } else {
       return false;
     }
  },
  getAdditionalHeadshots: function(){

    var arrHeadshots =   Session.get('actorProfilePicUrl').split(',');
    var arrProfilePic;

    for (i=0; i< arrHeadshots.length; i++){
      strHeadshotsHTML = strHeadshotsHTML + '<a href="#" id="'+arrHeadshots[i]+'" class="image-additional-headshots">';
      strHeadshotsHTML = strHeadshotsHTML + '<img height="75px" class="cover-xs headshot-thumbbnail" src="'+arrHeadshots[i]+'"></a>';
    }
    return strHeadshotsHTML;
		},
  getFormattedTags: function(){
    var strTags = '<div class="grid-1-1 well">';

    var languageTags = ActorTags.find({"tagName": /.*LANGUAGES.*/},{sort: ["tagName", "asc"]}).fetch();
    var strLangTag = getTagHtml('Languages', languageTags);

    var instrumentsTag = ActorTags.find({"tagName": /.*INSTRUMENTS.*/},{sort: ["tagName", "asc"]}).fetch();
    var strInstrumentsTag = getTagHtml('Instruments', instrumentsTag);

    var vocalTag = ActorTags.find({"tagName": /.*VOCAL RANGE.*/},{sort: ["tagName", "asc"]}).fetch();
    var strVocalTag = getTagHtml('Vocal Range', vocalTag);

    var physicalTag = ActorTags.find({"tagName": /.*PHYSICAL.*/},{sort: ["tagName", "asc"]}).fetch();
    var strPhysicalTag = getTagHtml('Physical', physicalTag);

    var dialectsTag = ActorTags.find({"tagName": /.*DIALECTS.*/},{sort: ["tagName", "asc"]}).fetch();
    var strDialectsTag = getTagHtml('Dialects', dialectsTag);

    var trainingTag = ActorTags.find({"tagName": /.*TRAINING.*/},{sort: ["tagName", "asc"]}).fetch();
    var trainingTagStr = getTagHtml('Training', trainingTag);

    strTags = strLangTag + strInstrumentsTag + strVocalTag + strPhysicalTag + strDialectsTag + trainingTagStr + '</div>';
    return strTags;

	},

    getParentName: function(){
        var ownerId = Invitations.findOne({email: Meteor.user().emails[0].address}).invitationHost;
        return Meteor.users.findOne({_id: ownerId}).username;
    },
    hasParent: function(){
        var ownerId = Invitations.findOne({email: Meteor.user().emails[0].address}).invitationHost;
        if (ownerId != null){
          return true;
        } else {
          return false;
        }
        //return Meteor.users.findOne({_id: ownerId}).username;
    },
    makeRangeSliderSubmit: function(){

        Meteor.defer(function() {
            import noUiSlider from '../includes/nouislider.js';

            var connectSlider = document.getElementById('connect');

            noUiSlider.create(connectSlider, {
                start: [20, 80],
                connect: true,
                step: 1,
                range: {
                    'min': 1,
                    'max': 99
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
                    valueMax.innerHTML = parseInt(values[handle]);
                } else {
                    valueMin.innerHTML = parseInt(values[handle]);
                }
            });

        });

    }
});

Template.actorsSubmit.events({
	'submit form': function(e) {
		e.preventDefault();

		var actorId = this._id;
        var ownerId = null;
        var shareWithParent = $('#shareWithParent').is(':checked');
        var checkedSAGAFTRA = "";
        var checkedEquity = "";
		var checkedTags = $('input:checkbox[name=tags]:checked').map(function() { return this.value; }).get();
        var ageMin =  $('#value-min').text();
        var ageMax =  $('#value-max').text();

            if (shareWithParent == "true" || shareWithParent == true){
                var invite = Invitations.find({email: Meteor.user().emails[0].address}).fetch();
                ownerId = invite[0].invitationHost;
            } else {
                ownerId = Meteor.userId();
            }

        if($(e.target).find('[name=chkSAG-AFTRA]').prop('checked')){
            checkedSAGAFTRA = $(e.target).find('[name=chkSAG-AFTRA]').val()
        }
        if($(e.target).find('[name=chkEquity]').prop('checked')){
            checkedEquity = $(e.target).find('[name=chkEquity]').val()
        }

        var profilePic = "";

        var imgFileName = $(e.target).find('[name=FirstName]').val() + '-' + $(e.target).find('[name=LastName]').val()

        //validate form
        var isValidForm = true;

        if ($('#profile-picture').attr("src") == ""){
          isValidForm = false;
          MeteorisFlash.set('danger', "Please upload a headshot");
        }
        else if ($(e.target).find('[name=FirstName]').val() == ""){
          isValidForm = false;
          MeteorisFlash.set('danger', "First name required");
        }
        else if ($(e.target).find('[name=LastName]').val() == ""){
          isValidForm = false;
          MeteorisFlash.set('danger', "Last name required");
        }
        else if ($('#location-multiselect-submit').val() == null){
          isValidForm = false;
          MeteorisFlash.set('danger', "At least one location is required");
        }
        else if ($('#gender-multiselect-submit').val() == null){
          isValidForm = false;
          MeteorisFlash.set('danger', "At least one gender is required");
        }
        else if ($('#ethnicity-multiselect-submit').val() == null){
          isValidForm = false;
          MeteorisFlash.set('danger', "At least one ethnicity is required");
        }
        else if (ageMin == "" || ageMax == ""){
          isValidForm = false;
          MeteorisFlash.set('danger', "Please set an age range");
        } else {
          isValidForm = true;
        }

        //end form validation


        if (isValidForm){
          //upload selected image to filePicker
          filepicker.setKey("Aa9kl5bRmRhu4n9uTysMsz");
          console.log('storing image: actor-headshot-' + imgFileName);

          //prep headshots
          var arrHeadshots =   Session.get('actorProfilePicUrl').split(',');
          var arrProfilePic;

          for (i=0; i< arrHeadshots.length; i++){
            var objProfilePic = { id: guid(), url: arrHeadshots[i]};
            if(i==0){
              arrProfilePic = [objProfilePic];
            } else {
              arrProfilePic.push(objProfilePic);
            }

          }

          //flush the following sessions
          Session.set('filePickerBlobURL', null);
          Session.set('actorProfilePicUrl', null);



      var actorProperties = {
        Gender: $('#gender-multiselect-submit').val(),
        FirstName: $(e.target).find('[name=FirstName]').val(),
        LastName: $(e.target).find('[name=LastName]').val(),
        Email: $(e.target).find('[name=Email]').val(),
        Phone: $(e.target).find('[name=Phone]').val(),
        Website: $(e.target).find('[name=Website]').val(),
        Twitter: $(e.target).find('[name=Twitter]').val().replace('@',''),
        Instagram: $(e.target).find('[name=Instagram]').val().replace('@',''),
        Location: $('#location-multiselect-submit').val(),
        EthnicRegion: $('#ethnicity-multiselect-submit').val(),
        Notes: $('#actor-submit').html(),
        VideoReel1: $(e.target).find('[name=video-reel-1]').val(),
        VideoReel2: $(e.target).find('[name=video-reel-2]').val(),
        VideoReel3: $(e.target).find('[name=video-reel-3]').val(),
        tags: checkedTags,
              isSAGAFTRA: checkedSAGAFTRA,
              isEquity: checkedEquity,
              AgeRangeMin: ageMin,
              AgeRangeMax: ageMax,
        profileImage: arrProfilePic,
        ownerId: ownerId

      } //end actorProperties

      //function call to collections/actors.js
      Meteor.call('actors', actorProperties,
        function(error, id) {
          if (error) {
            //display error to user
                      MeteorisFlash.set('danger', error.message);
            throwError(error.reason);

            if (error.error === 302)
              Router.go('actorsPage', {_id: error.details})
          }
          else {
            Session.set("actorProfilePicUrl", null);
                      MeteorisFlash.set('success', 'Actor added');
            Router.go('actorsPage', {_id: id});
          }
        });//end Meteor.call

        //   filepicker.storeUrl(
        //     $('#profile-picture').attr("src"),
        //     {filename: 'actor-headshot-' + imgFileName},
        //     function(Blob){
        //       console.log(JSON.stringify(Blob));
        //       //$('#profile-picture').attr("src", Blob.url);
        //       //Session.set('filePickerBlobURL', Blob.url);
        //       console.log('filepicker image url: '+Blob.url);
        //       var objProfilePic = { id: guid(), url: Blob.url};
        //       var profilePic = [objProfilePic];
        //
        //
        //
        //   } //end filepicker blob function
        // );//end filepicker.storeUrl

      } //end validForm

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
  'change #video-reel-1': function(e) {

    var videoSrc = $('#video-reel-1').val();
    var strEmbedCode = null;

      if (videoSrc != undefined){
  			strEmbedCode = getVideoEmbedHtml(videoSrc);

  		} else {
  			return '';
  		}

      $('#video-preview-1').html(strEmbedCode);
  },
  'change #video-reel-2': function(e) {

    var videoSrc = $('#video-reel-2').val();
    var strEmbedCode = null;

      if (videoSrc != undefined){
  			strEmbedCode = getVideoEmbedHtml(videoSrc);

  		} else {
  			return '';
  		}

      $('#video-preview-2').html(strEmbedCode);
  },
  'change #video-reel-3': function(e) {

    var videoSrc = $('#video-reel-3').val();
    var strEmbedCode = null;

      if (videoSrc != undefined){
  			strEmbedCode = getVideoEmbedHtml(videoSrc);

  		} else {
  			return '';
  		}

      $('#video-preview-3').html(strEmbedCode);
  },
  'click .image-suggestion': function(e) {
        e.preventDefault();

        var imgSrc = $(e.target).context.src;
        var imgId = $(e.target).context.parentNode.id;
        $('#profile-picture').attr("src", imgSrc);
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
  },
  'click #upload-additional-headshot': function (e) {
        e.preventDefault();
        console.log('uploading image');
        Session.set('uploadProfilePicInitiated', true);

        //assume session already has first headshot pic
        var actorHeadshots = Session.get("actorProfilePicUrl");
        var strHeadshotsHTML = '';

        filepicker.pick(
        {
          mimetypes: ['image/gif','image/jpeg','image/png'],
          services: ['COMPUTER','DROPBOX','FACEBOOK','IMAGE_SEARCH','URL'],
          multiple: false
        },
        function(InkBlob){
          Session.set("actorProfilePicUrl", actorHeadshots + ',' + InkBlob.url);
          var arrHeadshots =   Session.get('actorProfilePicUrl').split(',');

          for (i=0; i< arrHeadshots.length; i++){
            strHeadshotsHTML = strHeadshotsHTML + '<a href="#" id="'+arrHeadshots[i]+'" class="image-additional-headshots">';
            strHeadshotsHTML = strHeadshotsHTML + '<img height="75px" class="cover-xs headshot-thumbbnail" src="'+arrHeadshots[i]+'"></a>';
          }
          $('#additional-headshots').html(strHeadshotsHTML);

        },
        function(FPError){
          if(FPError && FPError.code !== 101)
            alert(FPError.toString());
          }
        );
  },
  'click .cancel-submission': function(e) {
		e.preventDefault();
    Session.set("actorProfilePicUrl", null);
    Router.go('actorsIndex');
	},
  'click #actor-tabs a': function (e) {
    e.preventDefault();
    $("#actor-tabs > .active").next("li").find("a").tab("show");
    var selTab = e.target.parentNode.id;

    if (selTab == 'tab-main-info'){
      //$('#main-info').attr("class", "active");
      $('#main-info').show();
      $('#div-video-reel').hide();
      $('#div-notes').hide();
      $('#div-special-skills').hide();
    } else if (selTab == 'tab-video-reel'){
      //$('#special-skills-info').attr("class", "active");
      $('#main-info').hide();
      $('#div-video-reel').show();
      $('#div-notes').hide();
      $('#div-special-skills').hide();

    } else if (selTab == 'tab-notes'){
      //$('#ethnicity-info').attr("class", "active");
      $('#main-info').hide();
      $('#div-video-reel').hide();
      $('#div-special-skills').hide();
      $('#div-notes').show();
    } else if (selTab == 'tab-special-skills'){
      $('#main-info').hide();
      $('#div-video-reel').hide();
      $('#div-special-skills').show();
      $('#div-notes').hide();
    }
     else {
      return true;
    }

  }


});
