ActorsController = MeteorisController.extend({
    /* get subscribtion from server with parameter criteria, and sort/limit */
    subscriptions: function() {
        var sort = MeteorisGridView.getSorting();
        sort.limit = this.limit();

        this.subscription = this.subs.subscribe('userData');
        this.subscription = this.subs.subscribe('users');
        this.subscription = this.subs.subscribe('invitations');
        //this.subscription = this.subs.subscribe('actors', this.getCriteriaMega(), sort);
        this.subscription = this.subs.subscribe('actors', sort);
        this.subscription = this.subs.subscribe('actortags');
        this.subscription = this.subs.subscribe('myscripts');
        this.subscription = this.subs.subscribe('scriptRoles');
        this.subscription = this.subs.subscribe('actorRoles');
        this.subscription = this.subs.subscribe('comments', this.params._id);

    },
    /* event searching data by user input with parameter */
    search: function(t) {

        Router.go('actorsIndex', {limit: this.limit()}, {query: "q=" + t.find('#search').value});
    },
    searchTags: function(t) {

      var d = new Date();
      d.setDate(d.getDate()-1);
      //Router.go('oppsIndex', {limit: this.limit()}, {query: "q=" + t.find('#search').value});
      Router.go('actorsIndex', {limit: this.limit()}, {query: "q=" + t});
      //return Opportunities.find({ $and: [{tags: t, deadline: {$gte: d}},{ $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}]});
    },
    searchCategory: function(t) {
      if (t == 'Male') {
        t = 'M';
      } else if (t == 'Female') {
        t = 'F';
      } else { t = 'T';};

      Router.go('actorsIndex', {limit: this.limit()}, {query: "q=" + t + "&category=true"});
      //return Opportunities.find({ $and: [{tags: t, deadline: {$gte: d}},{ $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}]});
    },
    searchMega: function(t) {

        Router.go('actorsIndex', {limit: this.limit()});
      //Router.go('actorsIndex', {limit: this.limit()}, {query: "q=" + t + "&category=true"});
      //return Opportunities.find({ $and: [{tags: t, deadline: {$gte: d}},{ $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}]});
  },
  searchNewActors: function(){
      //7 days ago
      var d = new Date();
      d.setDate(d.getDate()-7);
      //today
      var d2 = new Date();
      d2.setDate(d2.getDate());

      var models = Actors.find({dateCreated: {$gte: d}});

      return this.render('actorsIndex', {
          data: {
              ready: this.subscription.ready,
              isEmpty: models.count() === 0 ? true : false,
              models: models,
              hasMore: this.limit() == models.fetch().length ? this.route.path({limit: this.limit() + this.increment}) : null,
          }
      });

  },
    /* @override getCriteria */
    getCriteria: function() {
        var search = this.params.query.q ? this.params.query.q : "";
        var category = this.params.query.category;
        var ownerId = "";
        var isOrg = Meteor.users.findOne({_id: Meteor.userId()}).profile.isOrg;
        var accountEmail = Meteor.users.findOne({_id: Meteor.userId()}).emails[0].address;

        if(isOrg != undefined){
            if (isOrg == 'true'){
                ownerId = Meteor.userId();
            }
        } else {
            //use accounts invitationHostID
            if (accountEmail != ""){
                ownerId = Invitations.findOne({email: accountEmail}).invitationHost;
            }

        }

        if (category == 'true'){

          return {
                    ownerId: ownerId,
                    $or: [
                        {Gender: {$regex: search, $options: 'i'}}
                    ]

          };

        } else {

          return {
                    ownerId: ownerId,
                    $or: [
                        {FirstName: {$regex: search, $options: 'i'}},
                        {LastName: {$regex: search, $options: 'i'}},
                        {tags: {$regex: search, $options: 'i'}},
                        {Location: {$regex: search, $options: 'i'}}
                    ]

          };

        }



    },
    getCriteriaMega: function() {
        var search = Session.get('searchActorTextParms');
        //var category = Session.get('searchCategoryParms');
        var arrTags = Session.get('searchTagsParms');
        var location = Session.get('searchLocationParms');
        var locationMS = Session.get('searchLocationMSParms');
        var ethnicity = Session.get('searchEthnicityParms');
        var gender = Session.get('searchGenderParms');
        var union = Session.get('searchUnionParms');
        var equity = Session.get('searchEquityParms');
        var ageMin = Session.get('searchAgeMin');
        var ageMax = Session.get('searchAgeMax');
        var arrCategory;

        if (ageMin == '' || ageMin == null || ageMin == 'undefined'){
                ageMin = '1';
        }
        if (ageMax == '' || ageMax == null || ageMax == 'undefined'){
                ageMax = '99';
        }


        //prep searchbox text
        if (search == '' || search == null || search == 'undefined'){
            search = '';
        }

        //dynamically build search query
        var qry = {};


            if (union != '' && union != null && union != 'undefined'){
                if (union.length > 1){
                    //multiple parameters, use $or
                    var qry = {
                        $and: [
                            {$or: [
                               {isSAGAFTRA: 'SAG-AFTRA'},
                               {isEquity: 'Equity'}
                           ]},
                           {$or: [
                              {FirstName: {$regex: search, $options: 'i'}},
                              {LastName: {$regex: search, $options: 'i'}}
                          ]}
                        ]

                    };
                } else {
                    if (union.includes('SAG-AFTRA')){
                        qry.isSAGAFTRA = 'SAG-AFTRA';
                    }
                    if (union.includes('Equity')){
                        qry.isEquity = 'Equity';
                    }
                    if (union.includes('Nonunion')){
                        qry.isEquity = '';
                    }
                }

            } else {
                //just first and last name
                var qry = {
                   //  $or: [
                   //     {FirstName: {$regex: search, $options: 'i'}},
                   //     {LastName: {$regex: search, $options: 'i'}}
                   // ]
                   $and: [
                       {$and: [

                          {AgeRangeMin: {$gte: ageMin}},
                          {AgeRangeMax: {$lte: ageMax}}
                      ]
                    },
                      {$or: [
                         {FirstName: {$regex: search, $options: 'i'}},
                         {LastName: {$regex: search, $options: 'i'}}
                     ]}
                   ]
               };
            }

        //prep tags
        if (arrTags != '' && arrTags != null && arrTags != 'undefined'){

            qry.tags = {$in: arrTags};

        }

        if (gender != '' && gender != null && gender != 'undefined'){
            if (gender.includes(',')){
                arrGenderMS = gender.split(',');
                qry.Gender = {$in: arrGenderMS};
            } else {
                qry.Gender = {$in: gender};
            }

        }

        if (locationMS != '' && locationMS != null && locationMS != 'undefined'){
            if (locationMS.includes(',')){
                arrLocationMS = locationMS.split(',');
                qry.Location = {$in: arrLocationMS};
            } else {
                qry.Location = {$in: locationMS};
            }

        }

        if (ethnicity != '' && ethnicity != null && ethnicity != 'undefined'){
            if (ethnicity.includes(',')){
                arrEthnicity = ethnicity.split(',');
                qry.EthnicRegion = {$in: arrEthnicity};
            } else {
                qry.EthnicRegion = {$in: ethnicity};
            }

        }
        //search age ranges
       //  qry = {$or: [
       //     qry.AgeRangeMin = {$gte: ageMin},
       //     qry.AgeRangeMax = {$lte: ageMax}
       // ]}

        // if (ageMin != '' && ageMin != null && ageMin != 'undefined'){
        //         qry.AgeRangeMin = {$gte: ageMin};
        // }
        // if (ageMax != '' && ageMax != null && ageMax != 'undefined'){
        //         qry.AgeRangeMax = {$lte: ageMax};
        // }

        return qry;
    },
    index: function() {
        //var sort = MeteorisGridView.getSorting();
        var sort = {limit: 45, sort: {LastName: 1}};
        sort.limit = this.limit();

        //var models = Actors.find(this.getCriteria(), sort);
        var models = Actors.find(this.getCriteriaMega(), sort);
        Session.set('actorCount',  models.count());

        console.log("inside ActorsController index function");

        return this.render('actorsIndex', {
            data: {
                ready: this.subscription.ready,
                isEmpty: models.count() === 0 ? true : false,
                models: models,
                hasMore: this.limit() == models.fetch().length ? this.route.path({limit: this.limit() + this.increment}) : null,
            }
        });
    },
    /*
    opportunity_page: function() {


      return this.render('opportunityPage', {
        data: {
          model: this._loadModel(this.getId()),
        }

      });
    },
    */
    view: function() {
        return this.render('actorsView', {
            data: {
                model: this._loadModel(this.getId()),
            }
        });
    },
    /* private get user input docs */
    _getDoc: function(t) {
        return {
            title: t.find('#title').value,
            content: t.find('#content').value,
        };
    },
    /* uploading file using cfs:fileSystem package + cfs:ejson */
    _uploadImage: function() {
        var imageId = null;
        var file = $('#image').get(0).files[0];
        if (file) {
            var image = Images.insert(file, function(err) {
                if (err) {
                    MeteorisFlash.set('danger', err.message);
                    throw new Meteor.Error(err);
                }
            });
            imageId = image._id;
        }

        return imageId;
    },
    /* event inserting data */
    insert: function(t) {
        if (this._post) {
            //uploading file using cfs:fileSystem package + cfs:ejson

            console.log("inside ActorsController insert");
            var imageId = this._uploadImage();

            //set inserted doc
            var doc = this._getDoc(t);
            doc.imageId = imageId;

            Opportunities.insert(doc, function(err, _id) {
                if (err) {
                    MeteorisFlash.set('danger', err.message);
                    throw new Meteor.Error(err);
                }
                MeteorisFlash.set('success', "Success Inserting Actors");
                Router.go('actorsView', {_id: _id});
            });
        }
        return this.render('actorsInsert', {});
    },
    /* event updating data */
    update: function(t) {
        var _id = this.getId();
        var model = this._loadModel(_id);

        console.log("inside ActorsController update");

        if (this._post) {
            //uploading file using cfs:fileSystem package + cfs:ejson
            var imageId = this._uploadImage();

            //remove old image if user inputting new image
            if (imageId && model.imageId)
                Images.remove(model.imageId);

            //set updated doc
            var doc = this._getDoc(t);
            doc.imageId = imageId ? imageId : model.imageId;

            Opportunities.update(_id, {$set: doc}, function(err) {
                if (err) {
                    MeteorisFlash.set('danger', err.message);
                    throw new Meteor.Error(err);
                }
                MeteorisFlash.set('success', "Success Updating Posts");
            });
            Router.go('actorsView', {_id: _id});
        }
        return this.render('actorsUpdate', {
            data: {
                model: model,
            }
        });
    },
    /* event removing data by id */
    remove: function(_id) {
        Actors.remove(_id, function(err) {
            if (err) {
                MeteorisFlash.set('danger', err.message);
                throw new Meteor.Error(err);
            }
            MeteorisFlash.set('success', "Success Removing Actors");
        });
    },
    _loadModel: function(_id) {
        return Actors.findOne(_id);
    },
});
