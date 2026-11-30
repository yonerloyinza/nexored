-- Add get_subordinate_agents() function for hierarchical privacy
CREATE OR REPLACE FUNCTION get_subordinate_agents(p_trip_id UUID, p_user_id UUID)
RETURNS TABLE(agent_id UUID) AS $$
BEGIN
  RETURN QUERY
  WITH RECURSIVE agent_tree AS (
    SELECT tap.agent_id
    FROM trip_agent_permissions tap
    WHERE tap.trip_id = p_trip_id AND tap.parent_user_id = p_user_id
    UNION ALL
    SELECT child.agent_id
    FROM trip_agent_permissions child
    INNER JOIN agent_tree parent ON child.parent_user_id = parent.agent_id
    WHERE child.trip_id = p_trip_id
  )
  SELECT agent_tree.agent_id FROM agent_tree;
END;
$$ LANGUAGE plpgsql STABLE;
