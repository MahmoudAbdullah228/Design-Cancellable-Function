var cancellable = function (generator) {
  let cancelFn;

  const promise = new Promise((resolve, reject) => {
    let throwCancelled;

    cancelFn = () => {
      throwCancelled();
    };

    function handle(result) {
      if (result.done) {
        resolve(result.value);
        return;
      }

      let isCancelled = false;

      throwCancelled = () => {
        isCancelled = true;
        try {
          handle(generatorObj.throw("Cancelled"));
        } catch (e) {
          reject(e);
        }
      };

      result.value.then(
        (val) => {
          if (isCancelled) return;
          try {
            handle(generatorObj.next(val));
          } catch (e) {
            reject(e);
          }
        },
        (err) => {
          if (isCancelled) return;
          try {
            handle(generatorObj.throw(err));
          } catch (e) {
            reject(e);
          }
        },
      );
    }

    throwCancelled = () => {
      try {
        handle(generatorObj.throw("Cancelled"));
      } catch (e) {
        reject(e);
      }
    };

    try {
      handle(generatorObj.next());
    } catch (e) {
      reject(e);
    }
  });

  return [cancelFn, promise];
};
