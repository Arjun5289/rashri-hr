declare module 'aos' {
    interface AOS {
      init: (options?: any) => void;
      refresh: () => void;
    }
  
    const AOS: AOS;
    export = AOS;
  }
  