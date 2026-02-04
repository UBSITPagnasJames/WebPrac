import { Routes } from '@angular/router';
import { HomeComponent } from './parts/home/home.component';
import { UserProfileComponent } from './AcctSettings/user-profile/user-profile.component';
import { UserBioComponent } from './AcctSettings/user-bio/user-bio.component';
import { PaymentInfoComponent } from './AcctSettings/payment-info/payment-info.component';

export const routes: Routes = [
   { path: 'home',
     component: HomeComponent
},

{ path: 'userprofile',
component: UserProfileComponent

},

    { path: 'userbio',
        component: UserBioComponent
    
    },

    { path: 'paymentinfo',
        component: PaymentInfoComponent

    }


];




