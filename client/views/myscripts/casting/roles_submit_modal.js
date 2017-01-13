
Template.rolesSubmitModal.helpers({

	getScriptList: function(){
    //console.log("getScriptList for user " + Meteor.userId());
    //console.log("getScriptList count " + MyScripts.find({userId: Meteor.userId()}).count());
	return MyScripts.find({userId: Meteor.userId()}, {title: 1},{ sort: ['title','asc']});
  },
  hasRoles: function() {
  	var roleCount = ScriptRoles.find({scriptID: Session.get('selectedScriptId')}).count();
	if (roleCount > 0){
		return true;
	} else return false;
  },
  initToolTips: function(){
	  Meteor.defer(function() {
		  $('[data-toggle="tooltip"]').tooltip();
	  });
  },
	getCurrentRoles: function(){

		var scriptId = Session.get('selectedScriptId');
		return ScriptRoles.find({scriptID: scriptId});
	},
	getScriptTitle: function(){
		var scriptId = Session.get('selectedScriptId');
		var mySelScript = MyScripts.findOne({_id: scriptId});
		return mySelScript.title;
	},
	preselectScript: function () {
		Meteor.defer(function() {
			$("#script-project").val(Session.get("selectedScriptId"));

			});
	},
	makeGenderRoleMultiSelect: function(){
		var strGenderMS = '<select id="gender-role-multiselect" class="gender-role-multiselect" multiple="multiple" placeholder="Select Gender">';
			strGenderMS = strGenderMS + genderDDItems + '</select>';
			return new Handlebars.SafeString(strGenderMS);

	},
	makeEthnicityRoleMultiSelect: function(){
		var strEthnicityMS = '<select id="ethnicity-role-multiselect" class="ethnicity-role-multiselect" multiple="multiple" placeholder="Search Ethnicity">';
			strEthnicityMS = strEthnicityMS + ethnicityDDItems + '</select>';
			return new Handlebars.SafeString(strEthnicityMS);

	},
	makeRoleRangeSliderNoui: function(){

        Meteor.defer(function() {
            import noUiSlider from '../../includes/nouislider.js';
            var connectSlider = document.getElementById('connectRoleSubmit');
            var ageMin = Session.get('roleAgeMin');
            var ageMax = Session.get('roleAgeMax');

            if (ageMin == null || ageMin == '') {
                ageMin = 15;
            }
            if (ageMax == null || ageMax == ''){
                ageMax = 55;
            }

            console.log('init ageMin/ageMax: ' + ageMin + '-' + ageMax);

            noUiSlider.create(connectSlider, {
                start: [ageMin, ageMax],
                connect: true,
                step: 5,
                range: {
                    'min': 0,
                    'max': 100
                }
            });

            var connectBar = document.createElement('div'),
                connectBase = connectSlider.querySelector('.noUi-base');

            // Give the bar a class for styling and add it to the slider.
            connectBar.className += 'connectRoleSubmit';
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

            var valueMin = document.getElementById('role-min');
            var valueMax = document.getElementById('role-max');

            // When the slider value changes, update the input and span
            connectSlider.noUiSlider.on('update', function( values, handle ) {

                if ( handle ) {

                    valueMax.innerHTML = parseInt(values[handle]);
                } else {
                    valueMin.innerHTML = parseInt(values[handle]);
                }
            });

            connectSlider.noUiSlider.on('set', function(){
          	Session.set('RoleAgeMin', document.getElementById('role-min').innerHTML);
              Session.set('RoleAgeMax', document.getElementById('role-max').innerHTML);
              //Router.current().searchMega();
          });

          var setButton = document.getElementById('chkClear');

          setButton.addEventListener('click', function(){
          	connectSlider.noUiSlider.set([5,95]);
          });

        });

    }

});

Template.rolesSubmitModal.events({
	'change select': function(e) {
		var scriptId = $( "#script-project" ).val();
		Session.set('selectedScriptId', scriptId);

	},
	'change #gender-role-multiselect': function (e) {
		var selGender = $('#gender-role-multiselect').val();
		Session.set('roleGenderParms', selGender);
	},
	'change #ethnicity-role-multiselect': function (e) {
		var selEthnicity = $('#ethnicity-role-multiselect').val();
		Session.set('roleEthnicityParms', selEthnicity);
	},
	'click .delete-role': function(e) {
		var scriptRoleID = e.currentTarget.id;
		Meteor.call('deleteScriptRole', scriptRoleID);
		return true;
	},
	'keypress .edit-role': function (e) {
		if (event.which == 13 || event.keyCode == 13){
			e.preventDefault();
			var arrRoleId = $(e.target).attr('id').split('-');
			var roleId = arrRoleId[1];
			var fieldName = $(e.target).attr('name');
			var targetValue = $(e.target).find('[id='+roleId+']').context.innerText;
			var characterVal = '';
			var descVal = '';

			if (fieldName == 'character'){
				//update char
				characterVal = targetValue;
				descVal = $('#desc-'+roleId)[0].innerText
			} else if( fieldName == 'description'){
				//update desc
				descVal = targetValue;
				characterVal = $('#character-'+roleId)[0].innerText
			}

			$(e.target).blur();

			//update role details
			var roleDetails = {
				character:  characterVal,
				description: descVal
			};

			Meteor.call('updateRoleDetails', roleId, roleDetails,
				function(error, id) {
					if (error) {
						//display error to user
						MeteorisFlash.set('danger', error.message);
						throwError(error.reason);
					}
					else {
						MeteorisFlash.set('success', 'Role updated');
					}
				});

		}
	},
	'submit form': function(e) {
		e.preventDefault();

		var scriptId = this._id;

		var objRole = {
			scriptID: scriptId,
			character: $(e.target).find('[name=Character]').val(),
			gender: Session.get('roleGenderParms'),
			ageRange: $(e.target).find('[name=AgeRange]').val(),
			ageMin: Session.get('RoleAgeMin'),
			ageMax: Session.get('RoleAgeMax'),
			ethnicity: Session.get('roleEthnicityParms'),
			description: $(e.target).find('[name=message]').val()
		}
		//Console.log("opp submit id = " + id);

		//function call to collections/scriptRoles.js
		Meteor.call('addScriptRole', objRole,
			function(error, id) {
				if (error) {
					//display error to user
					throwError(error.reason);
				}
				else {
					return true;
				}
			});
			$('#modal-role-submit').modal("hide");
		//post._id = Posts.insert(post);
		//Router.go('postPage', post);
	}

});
