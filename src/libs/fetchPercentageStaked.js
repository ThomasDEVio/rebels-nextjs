export default function fetchPercentageStaked(setPercentageStaked, wallet) {
    const controller = new AbortController();
    const signal = controller.signal;
  
    try {
      fetch(`${process.env.NEXT_PUBLIC_WHOLEPATH_FETCH}/api/getStakedPercentage?wallet=${wallet}`, { signal })
        .then((response) => response.json())
        .then((data) => {
          if (data) {
            setPercentageStaked(data?.percentageStaked);
          }
        });
    } catch (error) {
      console.log(error);
    }
    return () => controller.abort();
  }
  