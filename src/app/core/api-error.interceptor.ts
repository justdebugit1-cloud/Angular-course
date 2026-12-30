import { HttpInterceptorFn } from "@angular/common/http";
import { catchError, throwError } from "rxjs";

export const apiErrorInterceptor: HttpInterceptorFn = (req, next) =>
  next(req).pipe(
    catchError(err => {
      console.error(`API error ${err.status} on ${req.url}`);
      alert('Something went wrong. Please try again.');
      return throwError(() => err);
  })
);