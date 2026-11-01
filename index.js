/**
 * @artale/pi-metrics
 * Metrics collection
 */

export async function util(args) {
  return { 
    tool: 'pi-metrics',
    message: 'Metrics collection',
    args 
  };
}

export async function metricsCommand(args) {
  return await util(args);
}
