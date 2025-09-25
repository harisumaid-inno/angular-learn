import { Routes } from '@angular/router';
import { TestRouteComponent } from './test-route/test-route.component';
import { ApiCallComponent } from './component/api-call/app.component';
import { HomeComponent } from './component/home/app.component';

export const routes: Routes = [
    {
        path: '',
        component: HomeComponent
    },
    {
        path: 'test-route',
        component: TestRouteComponent
    },
    {
        path: 'api-call',
        component: ApiCallComponent
    }
];
